$(document).ready(function () {
  $("form").submit(function (e) {
    e.preventDefault();

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let password = $("#password").val().trim();

    let con = $("con").val();
    let text = $("#text").val();
       let file = $("#text").val();
    let hasError = false;

    $("#e1").text("");
    $("#e2").text("");
    $("#e3").text("");
    $("#e4").text("");
    $("#e5").text("");
        $("#e5").text("");
    if (name === "") {
      $("#e1").text("Name  require.");
      hasError = true;
    }

    if (email === "") {
      $("#e3").text("Email  required.");
      hasError = true;
    }

    if (password === "") {
      $("#e2").text("Password  required.");
      hasError = true;
    } else if (password.length < 6) {
      $("#e2").text("Password must be at least 6 characters ");
      hasError = true;
    }

    if (password !== con) {
      $("#e4").text("Password must match ");
    }

    if (text === "") {
      $("#e5").text(" require.");
      hasError = true;
    }


 if (file === "") {
      $("#e6").text(" select file.");
      hasError = true;
    }






    if (!hasError) {
      alert("Form is valid!");
    }
  });
});
