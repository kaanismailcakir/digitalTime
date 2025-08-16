function GetTime() {
    let date = new Date();
    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();


    let day = date.getDate();
    let mounth = date.getMonth()+1;
    let years = date.getFullYear();


    (hour<10) ? document.getElementById("hour").innerText   = "0" + hour :
                document.getElementById("hour").innerText = hour;
    (minute<10) ? document.getElementById("minute").innerText = "0"+ minute :
        document.getElementById("minute").innerText = minute;
    (second<10) ? document.getElementById("second").innerText = "0"+ second :
                  document.getElementById("second").innerText = second;

    document.getElementById("date").innerText =  day + " / " +  mounth + " / " + years ;
}                
setInterval(function(){GetTime();},1000);