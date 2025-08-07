document.addEventListener("DOMContentLoaded", () => {
  fetch('templates/home.handlebars')
    .then(res => res.text())
    .then(templateSource => {
      const template = Handlebars.compile(templateSource);
      const html = template({});
      document.getElementById('app').innerHTML = html;

      const form = document.getElementById('promo-form');
      form?.addEventListener('submit', function (e) {
        e.preventDefault();
        document.querySelector('.mensaje-exito').style.display = 'block';
        form.reset();
      });
    });
});
