document.addEventListener('DOMContentLoaded', function() {
    const statusElement = document.getElementById('status') || document.body;
    
    // 1. Verifica se o Supabase está carregado
    if (!window.supabase) {
      const errorMsg = "❌ Biblioteca Supabase não carregada! Verifique:";
      statusElement.innerHTML = `
        ${errorMsg}
        <ul>
          <li>O script do Supabase está antes deste?</li>
          <li>Há erros de rede no console?</li>
          <li>O URL do CDN está correto?</li>
        </ul>
      `;
      throw new Error(errorMsg);
    }
  
    // 2. Configuração (EM PRODUÇÃO, USE VARIÁVEIS DE AMBIENTE!)
    const supabaseUrl = 'https://fyehbwoavecyqxqpwxxf.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ5ZWhid29hdmVjeXF4cXB3eHhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMjQ2MjgsImV4cCI6MjA3MDcwMDYyOH0.R_YlGNqXVdEGXGiyo-Ao6PNc80MqL0QvyYNvMG4IvlQ';
  
    // 3. Inicialização com verificação
    let supabaseClient;
    try {
      supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
      statusElement.textContent = "🔃 Conectando ao Supabase...";
      statusElement.style.color = "blue";
    } catch (initError) {
      statusElement.innerHTML = `
        ❌ Falha na inicialização: ${initError.message}
        <br>Verifique:
        <ul>
          <li>URL do Supabase: ${supabaseUrl}</li>
          <li>Chave anônima (3 primeiros chars): ${supabaseKey.substring(0, 3)}...</li>
        </ul>
      `;
      return;
    }
  
    // 4. Teste de conexão aprimorado
    async function testarConexao() {
      try {
        // Teste com timeout para evitar espera infinita
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error("Timeout: Servidor não respondeu após 5s")), 5000);
        
        const queryPromise = supabaseClient
          .from('categorias')
          .select('*')
          .limit(1);
        
        const { data, error } = await Promise.race([queryPromise, timeoutPromise]);
        
        if (error) throw error;
        
        statusElement.textContent = data.length > 0 
          ? `✅ Conexão OK! ${data.length} registro(s) encontrado(s)`
          : "⚠️ Conexão OK, mas tabela vazia";
        statusElement.style.color = data.length > 0 ? "green" : "orange";
        
      } catch (error) {
        let errorMessage = `❌ Erro: ${error.message}`;
        
        // Mensagens específicas para erros comuns
        if (error.message.includes("JWT")) {
          errorMessage += "<br>Problema com a chave de autenticação";
        } else if (error.message.includes("fetch")) {
          errorMessage += "<br>Falha de rede - verifique CORS e conexão";
        } else if (error.message.includes("timeout")) {
          errorMessage += "<br>O servidor não respondeu";
        }
        
        statusElement.innerHTML = errorMessage;
        statusElement.style.color = "red";
        
        console.error("Detalhes do erro:", {
          error,
          supabaseUrl,
          keyStart: supabaseKey.substring(0, 3) + '...'
        });
      }
    }
  
    testarConexao();
  });