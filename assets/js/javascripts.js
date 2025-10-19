jalaliDatepicker.startWatch({
  minDate: "attr",
  maxDate: "attr"
});

const btn = document.querySelector("#btn");

const validator = (event) => {
  const fname = document.querySelector("#firstName");
  const lname = document.querySelector("#lastName");
  const phN = document.querySelector("#phoneNumber");
  const email = document.querySelector("#email");
  const password = document.querySelector("#password");
  const birthday = document.querySelector("#date");
[fname, lname, phN, email, password, birthday].forEach(input => input.classList.remove("invalid"));

  let msg = "";
  if (!fname.value.trim()) {
    msg += "\nلطفا نام را وارد کنید";
    fname.classList.add("invalid");
  } else if (!/^[آ-ی]+([‌ ]?[آ-ی]+)*$|^$/.test(fname.value.trim())) {
    fname.classList.add("invalid");
    msg += "\nلطفا نام را فارسی و صحیح وارد کنید";
  }

  if(!lname.value.trim()){
        lname.classList.add("invalid");
        msg += "\nلطفا نام خانوادگی را وارد کنید";
    } else if(!/^[آ-ی]+([‌ ]?[آ-ی]+)*$/.test(lname.value.trim())){
        lname.classList.add("invalid");
        msg += "\nلطفا نام خانوادگی را فارسی و صحیح وارد کنید";
    }
    if(!birthday.value.trim()){
        birthday.classList.add("invalid");
        msg += "\nلطفا سال تولد خود را وارد کنید";

    }

    if(!phN.value.trim()){
        phN.classList.add("invalid");
        msg += "\nلطفا شماره تلفن را وارد کنید";
    } else if(!/^09\d{9}$/.test(phN.value.trim())){
        phN.classList.add("invalid");
        msg += "\nلطفا شماره تلفن را صحیح وارد کنید (مثال: 09123456789)";
    }
    if(!email.value.trim()){
        email.classList.add("invalid");
        msg += "\nلطفا ایمیل را وارد کنید";
    } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){
        email.classList.add("invalid");
        msg += "\nلطفا ایمیل را صحیح وارد کنید";
    }
    if(!password.value.trim()){
        password.classList.add("invalid");
        msg += "\nلطفا رمز عبور را وارد کنید";
    } else if(!/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password.value.trim())){
        password.classList.add("invalid");
        msg += "\nرمز عبور باید حداقل ۸ کاراکتر، شامل یک حرف بزرگ و یک عدد باشد و فقط حروف انگلیسی داشته باشد";
    }
    if(msg){
        event.preventDefault()
    }

    alert(msg || "فرم با موفقیت ارسال شد!");

};

btn.addEventListener("click", validator);
