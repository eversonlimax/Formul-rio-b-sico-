document.getElementById("formAcesso").addEventListener("submit", function(e) {
    e.preventDefault(); 
    const nome = document.getElementById("nome").value.trim();
    const gmail = document.getElementById("gmail").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (nome && gmail && senha) {
        alert(`Parabéns, ${nome}! Seu formulário enviado com sucesso.`);
        
        
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    } else {
        alert("Por favor, preencha todos os campos antes de enviar!");
    }
});
