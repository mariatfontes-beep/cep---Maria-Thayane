document.getElementById('buscar').addEventListener('click', async () => {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
  
    if (cep.length !== 8) {
      alert('CEP inválido. Digite 8 números.');
      return;
    }
  
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
  
      if (data.erro) {
        alert('CEP não encontrado.');
        return;
      }
  
      document.getElementById('logradouro').value = data.logradouro || '';
      document.getElementById('bairro').value = data.bairro || '';
      document.getElementById('cidade').value = data.localidade || '';
      document.getElementById('uf').value = data.uf || '';
      document.getElementById('complemento').value = data.complemento || '';
    } catch (error) {
      alert('Erro ao buscar o CEP.');
      console.error(error);
    }
  });
  
  