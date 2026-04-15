 function chamarApi() {
    const nome = document.getElementById("inputNome").value;
    const lista = document.getElementById("listaLogs");
    const item = document.createElement("li");
        item.className = "list-group-item";
            const agora = new Date().toLocaleTimeString();

    fetch(`http://localhost:8080/ola?nome=${encodeURIComponent(nome)}`)
      .then(response => response.text())
      .then(data => {
        // document.getElementById("resultado").innerText = data;
        item.innerHTML = `<strong>[${agora}]</strong> ${data}`;
        lista.prepend(item);
      })
      .catch(error => {
        document.getElementById("resultado").innerText = "Erro ao chamar API";
        console.error(error);
      });
  }