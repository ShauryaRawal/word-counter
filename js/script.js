// 🔗 Variables Defining Things!
const   text = document.getElementById("text"),
        words = document.getElementById("words"),
        chars = document.getElementById("chars"),
        copyBtn = document.querySelector(".copy")
        downloadBtn = document.querySelector(".download")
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
    link.download = "word-counter-text.txt";
    link.href = window.URL.createObjectURL(blob);
      
    link.click();
    window.URL.revokeObjectURL(link.href);
};  downloadBtn.addEventListener("click", downloadText);
// -----------------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------------//
// ----------------------------------------------script.js----------------------------------------------//
// -----------------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------------//

