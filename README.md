# 🧠 CurioMente - Explorador de Conhecimento

## 📱 Sobre o Aplicativo
**CurioMente** é um aplicativo educativo e interativo desenvolvido para estimular a curiosidade diária dos usuários. O app entrega pílulas de conhecimento ("fatos") de forma aleatória ou categorizada, cobrindo tópicos como Ciência, História, Animais e Tecnologia. O objetivo é transformar momentos ociosos em oportunidades de aprendizado rápido e divertido.

## 🛠 Tecnologias Utilizadas
*   **Framework:** React Native (via Expo SDK).
*   **Linguagem:** TypeScript.
*   **Estilização:** TailwindCSS (NativeWind) / Stylesheet.
*   **Gerenciamento de Estado:** React Hooks (useState, useEffect).

## 📚 Bibliotecas e Módulos do Expo
O projeto utiliza as seguintes bibliotecas fundamentais:

1.  **expo-font**: Para carregamento da fonte personalizada 'Inter', garantindo a identidade visual e legibilidade.
2.  **expo-status-bar**: Para controle da aparência da barra de status do dispositivo (claro/escuro) de acordo com o tema.
3.  **lucide-react-native**: Utilizada para os ícones da interface (Menu, Coração, Bússola, etc.), oferecendo vetores leves e escaláveis.
4.  **@google/genai**: SDK oficial do Google para integração com a IA Gemini, responsável por gerar o conteúdo dinâmico.
5.  **expo-constants**: Para gerenciamento de variáveis de ambiente e informações do dispositivo.

## 🌐 API Consumida
**Google Gemini API (Model: gemini-2.5-flash)**
Diferente de APIs estáticas que possuem um banco de dados limitado, o CurioMente utiliza a Inteligência Artificial Generativa para criar fatos únicos e infinitos.
*   **Dados Fornecidos:** Conteúdo do fato, Categoria (ex: Ciência), Fonte da informação.
*   **Funcionalidade:** O app envia um prompt para a IA solicitando uma curiosidade em JSON, garantindo formatação correta para exibição no card.

## nav Estrutura de Navegação
O aplicativo segue uma navegação híbrida e intuitiva:

1.  **Drawer Navigation (Menu Lateral):**
    *   Acessível pelo ícone de "Menu" no canto superior esquerdo.
    *   Contém links rápidos para todas as seções e Configurações.
2.  **Bottom Tabs (Abas Inferiores):**
    *   Permite alternância rápida entre as telas principais: **Início** (Home), **Explorar** e **Favoritos**.
3.  **Modal (Componente Flutuante):**
    *   Localizado na tela "Explorar". Ao clicar em uma categoria (ex: Animais), um Modal se abre sobrepondo a tela para exibir o fato solicitado sem que o usuário perca o contexto da navegação.

---
*Projeto desenvolvido para a disciplina de Desenvolvimento Mobile.*
