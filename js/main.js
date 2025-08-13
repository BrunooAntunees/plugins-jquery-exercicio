$(document).ready(function() {
  $('#carousel-images').slick({
    autoplay: true,
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    adaptiveHeight: true
  });

  $('#phone').mask('(00) 00000-0000', { placeholder: '(DDD) 12345-6789' });
  $('#cpf').mask('000.000.000-00', { placeholder: '123.456.789-00' });
  $('#cep').mask('00000-000', { placeholder: '012345-678' });

  $('#form').validate({
    rules: {
      name: { required: true },
      email: { required: true, email: true },
      phone: { required: true },
      address: { required: true },
      cep: { required: true },
      cpf: { required: true }
    },
    messages: {
      name: { required: "Por favor, insira seu nome completo" },
      email: {
        required: "Por favor, insira seu e‑mail",
        email: "Formato de e‑mail inválido"
      },
      phone: { required: "Por favor, insira seu número de telefone" },
      address: { required: "Por favor, insira seu endereço completo" },
      cep: { required: "Por favor, insira seu CEP" },
      cpf: { required: "Por favor, insira seu CPF" }
    },
    submitHandler: function(form) {
      alert("Sua requisição foi enviada para análise, parabéns pela aquisição!");
      form.reset();
    },
    invalidHandler: function(event, validator) {
      alert("Por favor, preencha os campos para prosseguir com a compra!");
    },
    errorClass: 'error',
    highlight: function(elem) { $(elem).addClass('error'); },
    unhighlight: function(elem) { $(elem).removeClass('error'); }
  });
});
