let settings = {
  theme: "dark",
  notifications: true,
  debug: true
};

let update = confirm("Debug ayarını silmek istiyor musunuz?");

if (update){
  delete settings.debug;
}else{
  console.log("Ayarları değiştirmediniz.");
}
console.log(settings);