const form=document.getElementById('feedbackForm');
const response=document.getElementById('response');
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    const message=document.getElementById('message').value.trim();
    if(!message){
        response.textContent="Please enter a message.";
        response.style.color="red";
        return;
    }
    response.textContent="Thank you for your feedback!";
    response.style.color="green";
    form.reset();
});
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function handleSubmit(e) {
    e.preventDefault();
    alert('Thanks for reaching out!');
}