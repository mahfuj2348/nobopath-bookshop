<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

function settings_map(): array {
    $rows = db()->query('SELECT `key`,`value` FROM settings')->fetchAll();
    $out=[]; foreach($rows as $row)$out[$row['key']]=$row['value']; return $out;
}

function public_products(string $where='p.active=1', array $params=[]): array {
    $sql="SELECT p.*,a.name author,pu.name publisher,c.name category FROM products p LEFT JOIN authors a ON a.id=p.author_id LEFT JOIN publishers pu ON pu.id=p.publisher_id LEFT JOIN categories c ON c.id=p.category_id WHERE {$where} ORDER BY p.sort_order DESC,p.id DESC";
    $stmt=db()->prepare($sql);$stmt->execute($params);
    return array_map(function($p){
        return [
            'id'=>(int)$p['id'],'slug'=>$p['slug'],'title'=>$p['title'],'author'=>$p['author']?:'Nobopath Bookshop','publisher'=>$p['publisher']?:'Nobopath Bookshop','category'=>$p['category']?:'অন্যান্য','price'=>(float)$p['price'],'oldPrice'=>(float)$p['old_price'],'cover'=>$p['cover_style']?:'cover-red','coverUrl'=>$p['cover_url']?:'','badge'=>$p['badge']?:'','description'=>$p['description']?:'','pages'=>(int)$p['pages'],'language'=>$p['language']?:'বাংলা','isbn'=>$p['isbn']?:'','edition'=>$p['edition']?:'','stock'=>(int)$p['stock'],'productType'=>$p['product_type'],'featured'=>(bool)$p['featured'],'bestseller'=>(bool)$p['bestseller'],'newArrival'=>(bool)$p['new_arrival']
        ];
    },$stmt->fetchAll());
}

$action=$_GET['action']??'bootstrap';
if($_SERVER['REQUEST_METHOD']==='GET'){
    if($action==='bootstrap'){
        $pdo=db();
        json_response(['ok'=>true,'settings'=>settings_map(),'products'=>public_products(),'categories'=>$pdo->query('SELECT id,name,slug,description,image_url imageUrl FROM categories WHERE active=1 ORDER BY sort_order,id')->fetchAll(),'authors'=>$pdo->query('SELECT id,name,slug,bio,image_url imageUrl,featured FROM authors WHERE active=1 ORDER BY featured DESC,name')->fetchAll(),'publishers'=>$pdo->query('SELECT id,name,slug,description,logo_url logoUrl,featured FROM publishers WHERE active=1 ORDER BY featured DESC,name')->fetchAll(),'content'=>$pdo->query('SELECT * FROM content_blocks WHERE active=1 ORDER BY type,sort_order,id')->fetchAll()]);
    }
    if($action==='products')json_response(['ok'=>true,'products'=>public_products()]);
    if($action==='product'){
        $items=public_products('p.active=1 AND p.slug=?',[(string)($_GET['slug']??'')]);
        if(!$items)json_response(['ok'=>false,'error'=>'Product not found'],404);json_response(['ok'=>true,'product'=>$items[0]]);
    }
    if($action==='track'){
        $stmt=db()->prepare('SELECT order_no,status,total,courier,tracking_code,created_at FROM orders WHERE order_no=? AND phone=?');$stmt->execute([$_GET['order_no']??'',$_GET['phone']??'']);
        $order=$stmt->fetch();if(!$order)json_response(['ok'=>false,'error'=>'অর্ডার পাওয়া যায়নি'],404);json_response(['ok'=>true,'order'=>$order]);
    }
    json_response(['ok'=>false,'error'=>'Unknown action'],404);
}

$data=input_json();
if($action==='incomplete'){
    $phone=trim((string)($data['phone']??''));if(!preg_match('/^01\d{9}$/',$phone))json_response(['ok'=>true,'skipped'=>true]);
    db()->exec("CREATE TABLE IF NOT EXISTS incomplete_orders (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,name VARCHAR(160) DEFAULT '',phone VARCHAR(30) DEFAULT '',email VARCHAR(160) DEFAULT '',address TEXT,cart_json LONGTEXT,cart_total DECIMAL(12,2) DEFAULT 0,last_step VARCHAR(80) DEFAULT '',recovered TINYINT(1) DEFAULT 0,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,INDEX(phone)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $q=db()->prepare('SELECT id FROM incomplete_orders WHERE phone=? AND recovered=0 ORDER BY id DESC LIMIT 1');$q->execute([$phone]);$id=$q->fetchColumn();
    if($id){$q=db()->prepare('UPDATE incomplete_orders SET name=?,email=?,address=?,cart_json=?,cart_total=?,last_step=? WHERE id=?');$q->execute([trim($data['name']??''),trim($data['email']??''),trim($data['address']??''),json_encode($data['items']??[],JSON_UNESCAPED_UNICODE),(float)($data['cartTotal']??0),trim($data['lastStep']??'checkout'),$id]);}
    else{$q=db()->prepare('INSERT INTO incomplete_orders(name,phone,email,address,cart_json,cart_total,last_step) VALUES (?,?,?,?,?,?,?)');$q->execute([trim($data['name']??''),$phone,trim($data['email']??''),trim($data['address']??''),json_encode($data['items']??[],JSON_UNESCAPED_UNICODE),(float)($data['cartTotal']??0),trim($data['lastStep']??'checkout')]);}
    json_response(['ok'=>true]);
}
if($action==='order'){
    $required=['name','phone','district','area','address','items'];foreach($required as $key)if(empty($data[$key]))json_response(['ok'=>false,'error'=>"{$key} is required"],422);
    if(!preg_match('/^01\d{9}$/',(string)$data['phone']))json_response(['ok'=>false,'error'=>'সঠিক ফোন নম্বর দিন'],422);
    if(!is_array($data['items'])||count($data['items'])>50)json_response(['ok'=>false,'error'=>'Invalid cart'],422);
    $pdo=db();$pdo->beginTransaction();
    try{
        $subtotal=0;$orderItems=[];
        $get=$pdo->prepare('SELECT id,title,price,stock FROM products WHERE id=? AND active=1 FOR UPDATE');
        foreach($data['items'] as $item){$qty=max(1,min(99,(int)($item['quantity']??1)));$get->execute([(int)($item['productId']??0)]);$p=$get->fetch();if(!$p)throw new RuntimeException('একটি পণ্য আর পাওয়া যাচ্ছে না');if((int)$p['stock']<$qty)throw new RuntimeException($p['title'].' পর্যাপ্ত স্টকে নেই');$line=(float)$p['price']*$qty;$subtotal+=$line;$orderItems[]=[$p,$qty,$line];}
        $settings=settings_map();$delivery=$subtotal>=(float)($settings['free_delivery_min']??999)?0:(float)($settings['delivery_charge']??70);$total=$subtotal+$delivery;
        $customer=$pdo->prepare('INSERT INTO customers (name,phone,email,district,area,address,total_orders,total_spent) VALUES (?,?,?,?,?,?,1,?) ON DUPLICATE KEY UPDATE name=VALUES(name),email=VALUES(email),district=VALUES(district),area=VALUES(area),address=VALUES(address),total_orders=total_orders+1,total_spent=total_spent+VALUES(total_spent),id=LAST_INSERT_ID(id)');
        $customer->execute([trim($data['name']),$data['phone'],trim($data['email']??''),$data['district'],$data['area'],trim($data['address']),$total]);$customerId=(int)$pdo->lastInsertId();
        $orderNo='PNK-'.date('ymd').'-'.str_pad((string)random_int(1,99999),5,'0',STR_PAD_LEFT);
        $order=$pdo->prepare('INSERT INTO orders (order_no,customer_id,customer_name,phone,email,district,area,address,note,subtotal,delivery_charge,total,payment_method) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $order->execute([$orderNo,$customerId,trim($data['name']),$data['phone'],trim($data['email']??''),$data['district'],$data['area'],trim($data['address']),trim($data['note']??''),$subtotal,$delivery,$total,'Cash on Delivery']);$orderId=(int)$pdo->lastInsertId();
        $lineStmt=$pdo->prepare('INSERT INTO order_items (order_id,product_id,title,price,quantity,total) VALUES (?,?,?,?,?,?)');$stock=$pdo->prepare('UPDATE products SET stock=stock-? WHERE id=?');
        foreach($orderItems as [$p,$qty,$line]){$lineStmt->execute([$orderId,$p['id'],$p['title'],$p['price'],$qty,$line]);$stock->execute([$qty,$p['id']]);}
        $pdo->prepare("INSERT INTO activity_logs (action,resource,resource_id,details,ip_address) VALUES ('new_order','orders',?,?,?)")->execute([$orderId,json_encode(['order_no'=>$orderNo,'total'=>$total]),$_SERVER['REMOTE_ADDR']??'']);
        try{$pdo->prepare('UPDATE incomplete_orders SET recovered=1 WHERE phone=? AND recovered=0')->execute([$data['phone']]);}catch(Throwable $ignored){}
        $pdo->commit();json_response(['ok'=>true,'orderId'=>$orderNo,'total'=>$total,'delivery'=>$delivery]);
    }catch(Throwable $e){$pdo->rollBack();json_response(['ok'=>false,'error'=>$e->getMessage()],422);}
}
json_response(['ok'=>false,'error'=>'Unknown action'],404);
