function updateDateTime() {
  const now = new Date();
  const formattedDateTime = now.toLocaleString(); 
  document.getElementById('current-date-time').textContent = formattedDateTime;
}
updateDateTime();
setInterval(updateDateTime, 1000);
