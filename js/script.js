// 🔗 Variables Defining Things!
const   text = document.getElementById("text"),
        words = document.getElementById("words"),
        chars = document.getElementById("chars"),
        copyBtn = document.querySelector(".copy"),
        downloadBtn = document.querySelector(".download"),
        textarea = document.getElementById("text");
    
// 📝 Adding Event Listener to count when someone writes on textarea!
text.addEventListener("input", ()=> {
    const value = text.value.trim();
    words.textContent = value ? value.split(/\s+/).length : 0; // true and false condition
    chars.textContent = text.value.length;
});

// 🗒️ A Functionable Copy Button!
function copytxt(){
    navigator.clipboard.writeText(textarea.value).then(()=>{
        console.log("Copied to Clipboard!");
        copyBtn.innerHTML = `<span class="material-symbols-outlined">copy_all</span>Copied!`;
        function revertCopyTxt(){
            copyBtn.innerHTML    = `<span class="material-symbols-outlined">copy_all</span>Copy`;
        }
        setTimeout(revertCopyTxt, 2000);
    });
}
copyBtn.addEventListener("click", copytxt);

// 📩 A Functionable Download button!
function downloadText() {
    const textContent = textarea.value;
    const blob = new Blob([textContent], { type: "text/plain" });

    const link = document.createElement("a");
    link.download = "word-counter-text-" + new Date().toLocaleDateString('en-GB').replace(/\//g, '-') + "-" + Date.now() + ".txt"; // name of the file with current date and time
    link.href = window.URL.createObjectURL(blob);
      
    link.click();
    window.URL.revokeObjectURL(link.href);
};  downloadBtn.addEventListener("click", downloadText);

// 📃 Auto resizable Textarea Element (resizes automatically to fit the content)
textarea.addEventListener("input", function() {
    this.style.height = "auto";
    this.style.height = (this.scrollHeight) + "px";
});


// 🌞 And Finally The Theme Toggle btn
document.addEventListener('DOMContentLoaded', function(){
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    if (!themeToggle || !themeIcon) return;

    const storedTheme = localStorage.getItem('theme');

    function applyTheme(theme){
        if (theme === 'dark'){
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.textContent = 'dark_mode';
        } else if (theme === 'light'){
            document.documentElement.setAttribute('data-theme', 'light');
            themeIcon.textContent = 'light_mode';
        } else {
            document.documentElement.removeAttribute('data-theme');
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            themeIcon.textContent = prefersDark ? 'dark_mode' : 'light_mode';
        }
    }

    applyTheme(storedTheme);

    themeToggle.addEventListener('click', ()=>{
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('theme', next);
    });


    const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    if (mq && typeof mq.addEventListener === 'function'){
        mq.addEventListener('change', (e)=>{
            if (!localStorage.getItem('theme')){
                themeIcon.textContent = e.matches ? 'dark_mode' : 'light_mode';
            }
        });
    }
});


// -----------------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------------//
// ----------------------------------------------script.js----------------------------------------------//
// -----------------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------------//