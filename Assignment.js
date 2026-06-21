        function checkAge1() {
            var age1 = document.getElementById("age1").value;

            if (age1 >= 10) {
                alert("You can go to the big games!"); 
            }
            if (age1 < 10) {
                alert("You are not old enough to go to the big games.");
            }
        }
        function checkAge2() {
            var age2 = document.getElementById("age2").value;

            if (age2 < 5) {
                alert("Ask your parents to come with you.");
            }
        }

        function checkHeight() {
            var height = document.getElementById("height").value;

            if (height >= 120) {
                alert("You can ride the roller coaster!");
            }
        }

        function checkToys() {
            var toys = document.getElementById("toys").value;

            if (toys <= 10) {
                alert("Your toy box has enough space.");
            }
            if (toys > 10) {
                alert("Your toy box is too full!");
            }
        }

        function checkLucky() {
            var lucky = document.getElementById("lucky").value;

            if (lucky == 7) {
                alert("Lucky number matched!");
            }
                if (lucky != 7) {   
                    alert("Lucky number does not match!");
                }
        }

        function checkCode() {
            var code = document.getElementById("code").value;

            if (code === "1234") {
                alert("Correct code!");
            }
            if (code !== "1234") {
                alert("Incorrect code!");
            }
        }

        function checkAge3() {
            var age3 = document.getElementById("age3").value;

            if (age3 == 8) {
                alert("You are  8 years old.");
            }
                if (age3 != 8) {
                    alert("You are not 8 years old.");
                }
        }

        function checkFav() {
            var fav = document.getElementById("fav").value;

            if (fav == "5") {
                alert("Favorite number is exactly 5.");
            }
            if (fav != "5") {
                alert("Favorite number is not exactly 5.");
            }
        }