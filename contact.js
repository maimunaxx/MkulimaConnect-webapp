 const form=document.querySelector(".contact-form")
 const confirmation=document.getElementById("confirmation")
 form.addEventListener("submit", function (e){
    e.preventDefault()
    form.reset()
    confirmation.classList.remove("hidden")

    setTimeout(()=>{
        confirmation.classList.add("hidden");
    }, 5000);
})
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    if (answer.style.display === 'block') {
      answer.style.display = 'none';
    } else {
      document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
      answer.style.display = 'block';
    }
  });
});

 
