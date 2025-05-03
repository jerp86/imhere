# ImHere

Este é um projeto de estudo desenvolvido durante o curso **"Fundamentos do React Native"** da Rocketseat.

## Sobre o Projeto

O **ImHere** é um aplicativo simples que permite gerenciar participantes de um evento. Ele foi criado com o objetivo de praticar os conceitos fundamentais do React Native, como:

- Componentização
- Estilização com StyleSheet
- Gerenciamento de estado
- Manipulação de listas

## Estrutura do Projeto

A estrutura do projeto está organizada da seguinte forma:

```
assets/       # Imagens e ícones do projeto
src/
  screens/    # Telas do aplicativo
    components/  # Componentes reutilizáveis
      Button/     # Componente de botão
        index.tsx  # Implementação do componente
        styles.ts  # Estilização do componente
        types.ts   # Tipos utilizados no componente
      Participant/ # Componente de participante
        index.tsx  # Implementação do componente
        styles.ts  # Estilização do componente
        types.ts   # Tipos utilizados no componente
    Home/         # Tela principal
      utils/      # Funções utilitárias
        handleParticipantAdd/  # Lógica para adicionar participantes
          index.ts  # Implementação da lógica
          types.ts  # Tipos utilizados na lógica
        handleParticipantRemove.ts  # Lógica para remover participantes
```

Essa estrutura foi projetada para manter o código organizado e facilitar a reutilização de componentes e funções.

## Como Executar

1. Certifique-se de ter o ambiente de desenvolvimento React Native configurado. Siga o guia oficial da [Rocketseat](https://react-native.rocketseat.dev/).
2. Clone este repositório:
   ```bash
   git clone https://github.com/<seu-usuario>/imhere.git
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Execute o projeto:
   ```bash
   npm start
   ```

## Licença

Este projeto é apenas para fins de estudo e está licenciado sob a [Licença MIT](./LICENSE).