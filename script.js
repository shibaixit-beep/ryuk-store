const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const msg = document.getElementById("msg");
const copyBtn = document.getElementById("copyText");
const ctaButtons = document.querySelectorAll("[data-cta]");

ctaButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const packageName = btn.getAttribute("data-cta");
    if (msg) msg.value = msg.value.replace("[PACKAGE_NAME]", packageName);
    // scroll to contact
    document.getElementById("contact")?.scrollIntoView({behavior:"smooth"});
  });
});

copyBtn?.addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText(msg?.value || "");
    copyBtn.textContent = "Copied ✅";
    setTimeout(()=> copyBtn.textContent = "Copy message", 1200);
  }catch(e){
    copyBtn.textContent = "Copy failed";
  }
});