function changeBackgroundColor() {
      const colors = ["#D3D3D3", "#98FB98", "#E0B0FF", "#EEDD82", ];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      document.body.style.backgroundColor = randomColor;
      console.log(randomColor);
    }

    function validateForm() {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const errorMessage = document.getElementById("errorMessage");

      if (name === "" || email === "") {
        errorMessage.textContent = "Both fields are required.";
        return false;
      } else {
        errorMessage.textContent = "";
        alert("Form Submitted Successfully!");
        return true;
      }
    }