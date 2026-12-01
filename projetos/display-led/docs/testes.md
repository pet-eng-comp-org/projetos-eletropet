# Plano e registro de testes — Display LED

**Todos os casos abaixo estão pendentes.** A leitura do código não substitui compilação e ensaio físico.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Revisão do firmware e circuito: pendente.
- Placa, fonte e montagem: pendentes.
- IDE, core e bibliotecas com versões: pendentes.
- Rede e navegador: registrar sem expor senhas.

| ID | Procedimento | Critério esperado/proposto | Estado | Resultado/evidência |
| --- | --- | --- | --- | --- |
| T01 | Compilar para a placa documentada | Compilação concluída; registrar avisos | Pendente | Não executado |
| T02 | Iniciar com Wi-Fi disponível | IP no serial e mensagem inicial no display | Pendente | Não executado |
| T03 | Abrir a página sem credenciais | Solicitação de autenticação | Pendente | Não executado |
| T04 | Acessar cada comando com credenciais válidas | Mensagem correspondente aparece e percorre o display | Pendente | Não executado |
| T05 | Acionar limpeza | Mensagem deixa de aparecer | Pendente | Não executado |
| T06 | Solicitar rotas de comando sem autenticação | Comando não altera o display | Pendente | Não executado |
| T07 | Reiniciar o circuito | Reinicia e volta ao estado inicial previsto após conectar | Pendente | Não executado |
| T08 | Iniciar sem Wi-Fi | Caracterizar o bloqueio previsto no laço de conexão e registrar como limitação | Pendente | Não executado |
| T09 | Desconectar e restabelecer Wi-Fi durante uso | Caracterizar recuperação e necessidade de reinício; critério final a definir | Pendente | Não executado |

Para T08/T09, observar o comportamento não significa aprovar resiliência. Registrar resultados e decidir mudanças necessárias. Após executar, acrescentar logs/fotos sem credenciais e atualizar os estados no README e no catálogo.
