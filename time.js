function updateTime() {
    const now = new Date();
    document.getElementById('headerDate').innerText = now.toLocaleDateString('ar-EG');
    document.getElementById('headerTime').innerText = now.toLocaleTimeString('ar-EG');
}
setInterval(updateTime, 1000);