function toggleMenu() {
  const menu = document.getElementById('sideMenu');
  menu.classList.toggle('open');
}

function showSection(sectionId, titleText) {
  document.querySelector('.menu').style.display = 'none';
  document.getElementById('sideMenu').classList.remove('open');

  const header = document.querySelector('header');
  header.innerHTML = `<h1 class="section-title">${titleText}</h1>`;

  // همه بخش‌ها رو مخفی کن
  document.querySelectorAll('main section').forEach(sec => sec.classList.add('hidden'));

  // فقط بخش انتخاب‌شده رو نشون بده
  document.getElementById(sectionId).classList.remove('hidden');

  // دکمه و نوار بالای صفحه
  document.getElementById('backBtn').classList.remove('hidden');
  document.getElementById('topBarText').innerText = titleText;
}

function goBack() {
  document.querySelector('.menu').style.display = 'flex';
  const header = document.querySelector('header');
  header.innerHTML = `<h1>پاسخ به شبهات دینی</h1>`;

  document.querySelectorAll('main section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById('backBtn').classList.add('hidden');
  document.getElementById('topBar').classList.add('hidden');
}/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/JavaScript.js to edit this template
 */


