# Registro de Uso de Inteligência Artificial

Conforme solicitado nas diretrizes do teste, este documento descreve como as ferramentas de IA foram utilizadas no desenvolvimento das soluções, quais prompts foram empregados e como as respostas foram validadas.

---

## Atividade: Refinamento da Documentação (READMEs)

**Objetivo:** Após finalizar a implementação funcional de todas as soluções lógicas, utilizei a IA para revisar e padronizar a documentação (`README.md`) do projeto, garantindo clareza e coesão.

**Ferramenta Utilizada:** Cursor 

### 1. Prompt Utilizado

Para esta tarefa, forneci à IA o contexto completo dos meus arquivos (código-fonte e os rascunhos dos READMEs) e utilizei o seguinte prompt: 
"Revise o codigo completo e melhore todos os readme de cada pasta incluindo a principal, eles devem ser claro e coeso, além disso deve ensinar a rodar cada arquivo. Não altere nada nos arquivos script.js de nenhuma pasta, altere apenas o readme"

### 2. Como a Sugestão foi Aplicada

A IA gerou uma estrutura unificada para o `README.md` principal e para os arquivos `README.md` de cada subpasta (pergunta_1, pergunta_2, etc.). A sugestão foi aplicada da seguinte forma:

* **README Principal:** O conteúdo sugerido foi utilizado como base, incluindo as seções de "Pré-requisitos" e "Como Executar as Soluções".
* **READMEs das Perguntas:** A estrutura sugerida para documentar a "Estratégia Adotada" em cada pergunta foi copiada.

### 3. Processo de Validação e Senso Crítico

A sugestão da IA não foi aceita cegamente. O seguinte processo de validação foi executado:

1.  **Validação das Instruções:** Testei manualmente *cada um* dos comandos de execução sugeridos pela IA para garantir que eles estavam corretos e funcionavam no meu ambiente.
2.  **Validação da Estratégia:** Li a descrição da "Estratégia Adotada" gerada pela IA e a comparei com o meu código-fonte (`script.js`). Fiz ajustes manuais no texto para garantir que a explicação refletia *exatamente* o meu raciocínio e a lógica que eu implementei, corrigindo qualquer interpretação equivocada da IA.
3.  **Validação de Coesão:** Ajustei a formatação (uso de Markdown) e o tom para manter a consistência em todo o projeto.
4.  **Verificação de Restrições:** Confirmei que a IA obedeceu à instrução de *não* sugerir alterações no código-fonte e focou exclusivamente nos arquivos de documentação.