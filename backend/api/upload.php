<?php
declare(strict_types=1);
require __DIR__ . '/db.php';require_admin();verify_csrf();
if(empty($_FILES['file'])||$_FILES['file']['error']!==UPLOAD_ERR_OK)json_response(['ok'=>false,'error'=>'Upload failed'],422);
$file=$_FILES['file'];if($file['size']>12*1024*1024)json_response(['ok'=>false,'error'=>'File is too large (max 12MB)'],422);
$finfo=new finfo(FILEINFO_MIME_TYPE);$mime=$finfo->file($file['tmp_name']);$allowed=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp','image/svg+xml'=>'svg','audio/mpeg'=>'mp3','audio/ogg'=>'ogg','audio/wav'=>'wav','audio/x-wav'=>'wav','audio/webm'=>'webm','video/webm'=>'webm','audio/mp4'=>'m4a'];if(!isset($allowed[$mime]))json_response(['ok'=>false,'error'=>'JPG, PNG, WEBP, SVG, MP3, WAV, OGG বা audio WEBM দিন'],422);if(str_starts_with($mime,'image/')&&$file['size']>5*1024*1024)json_response(['ok'=>false,'error'=>'Image সর্বোচ্চ 5MB হতে পারবে'],422);
$dir=dirname(__DIR__).'/uploads';if(!is_dir($dir))mkdir($dir,0755,true);$name=date('YmdHis').'-'.bin2hex(random_bytes(5)).'.'.$allowed[$mime];if(!move_uploaded_file($file['tmp_name'],$dir.'/'.$name))json_response(['ok'=>false,'error'=>'Could not save file'],500);log_activity('upload','media',null,['file'=>$name,'mime'=>$mime]);json_response(['ok'=>true,'url'=>'/uploads/'.$name,'mime'=>$mime,'media_type'=>(str_starts_with($mime,'audio/')||$mime==='video/webm')?'audio':'image']);
