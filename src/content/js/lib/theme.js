// theme switcher
const
  key = 'theme',
  switcher = Array.from( document.getElementsByName('themeswitcher') );

if (switcher.length) {

  themeChange( localStorage.getItem(key) );

  const form = switcher[0].form;

  // enter/space key event
  form.addEventListener('keydown', e => {

    if (e.keyCode === 13 || e.keyCode === 32) {

      e.preventDefault();
      const active = (switcher.findIndex(s => s.checked) + 1) % switcher.length;
      themeChange( switcher[ active ].value );

    }

  });

  // change event
  form.addEventListener('change', e => themeChange( e.target.value ));

}

// storage event
window.addEventListener('storage', e => {

  if (e.key === key && e.newValue !== e.oldValue) {
    themeChange( e.newValue );
  }

});


// change theme
function themeChange(theme) {

  theme = theme || '';

  const active = switcher.find(s => s.value === theme);
  if (active) active.checked = true;

  document.documentElement.dataset[ key ] = theme;
  localStorage.setItem(key, theme);

}
