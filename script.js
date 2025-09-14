document.getElementById('changeBtn').onclick = function() {
  document.getElementById('user-age').textContent = '30';

  var username = document.getElementsByClassName('username');
  username.style.color = 'blue';

  var hobbies = document.getElementsByTagName('li');
  hobbies.textContent = 'Music';
  hobbies[1].textContent = 'Sports';
  hobbies[2].textContent = 'Gaming';

  var img = document.querySelector('#profile-pic');
  img.setAttribute('src', 'https://via.placeholder.com/120/007bff/ffffff?text=AI+DEV');

  document.querySelectorAll('li').forEach(function(li){
    li.classList.add('highlight');
  });

  console.log('New img src:', img.getAttribute('src'));

  img.setAttribute('alt', 'User Avatar');

  username.setAttribute('id', 'highlighted');
};

