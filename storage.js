
// ===== Central Storage =====

// ดึงข้อมูล
function getData(key){
  return JSON.parse(localStorage.getItem(key)) || [];
}

// บันทึก
function setData(key,data){
  localStorage.setItem(key,JSON.stringify(data));
}

// เพิ่ม
function addData(key,item){
  const d = getData(key);
  d.push(item);
  setData(key,d);
}

// notification
function notify(type,message){
  addData("notifications",{
    id:Date.now(),
    type,
    message,
    read:false,
    time:Date.now()
  });
}

// sync
function autoSync(fn){
  setInterval(fn,1500);
  window.addEventListener("storage",fn);
}
