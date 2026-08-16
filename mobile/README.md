# TAFIPE — app mobile (Expo / React Native)

App nativo do TAFIPE: aponta a câmera para a placa de um carro, lê a placa
por OCR on-device, deixa você confirmar marca/modelo/ano e mostra o valor de
referência na tabela FIPE — o mesmo produto demonstrado em [`index.html`](../index.html),
agora como app de verdade em vez de uma landing page.

## Compatível com o Expo Go

O projeto está fixado na **Expo SDK 54** de propósito, não na mais recente — é a versão que o
app Expo Go das lojas (App Store / Play Store) suporta no momento. Rodar `npx expo install --fix`
ou atualizar o pacote `expo` sem checar isso pode voltar o projeto pra uma SDK mais nova que o
Expo Go da loja ainda não suporta, quebrando o "escanear QR code e abrir" para quem não tem um
dev client próprio.

## Stack

- [Expo](https://expo.dev) SDK 54 + [expo-router](https://docs.expo.dev/router/introduction/) (navegação por arquivos, em `app/`)
- `expo-camera` (`CameraView`) para captura da placa
- `@react-native-ml-kit/text-recognition` (Google ML Kit) para o OCR on-device
- API pública e gratuita da FIPE: [`parallelum.com.br/fipe`](https://parallelum.com.br/fipe/)
- `@react-native-async-storage/async-storage` para o histórico de consultas, salvo localmente no aparelho
- Fontes Manrope / JetBrains Mono via `@expo-google-fonts`, mesma paleta de cores da landing page (`lib/theme.ts`)

## Estrutura

```
mobile/
  app/            rotas (expo-router): index, scanner, manual-plate, brand, model, year, result, history
  components/      Screen, Button, Card, PickerList — peças de UI reutilizadas nas telas
  lib/             theme, tipos, cliente da API FIPE, extração/validação de placa, histórico (AsyncStorage),
                    contexto React que carrega o estado da consulta entre as telas
```

Fluxo: `scanner` (ou `manual-plate`) → detecta/recebe a placa → `brand` → `model` → `year` (dispara a
consulta do valor ao ser escolhido) → `result` (salva no histórico automaticamente).

## Importante: OCR precisa de um dev client, não roda no Expo Go

`@react-native-ml-kit/text-recognition` é um módulo nativo. Ele **não funciona dentro do app Expo Go**
(o app genérico da loja) — é preciso gerar seu próprio build de desenvolvimento:

```bash
cd mobile
npm install
npx expo prebuild          # gera as pastas ios/ e android/ nativas
npx expo run:android       # ou: npx expo run:ios (precisa de macOS)
```

Ou, sem instalar Android Studio/Xcode localmente, usar o [EAS Build](https://docs.expo.dev/build/introduction/)
da Expo na nuvem:

```bash
npm install -g eas-cli
eas login
eas build --profile development --platform android
```

Sem isso, `npx expo start` ainda funciona para navegar pelas telas (Home, histórico, seleção de
marca/modelo/ano), só a etapa de OCR na tela de scanner vai falhar até existir um dev client.

## Rodando

```bash
cd mobile
npm install
npm run android   # ou npm run ios / npm run web
```

## Decisões

- **Sem chave de API paga**: a consulta FIPE usa a API pública gratuita `parallelum.com.br/fipe`, a
  mesma já usada no `support.js` da landing page — não depende de nenhuma credencial.
- **Histórico só local**: fica salvo em `AsyncStorage`, no próprio aparelho; não existe backend/conta
  de usuário neste app ainda.
- **Placa é sempre opcional**: como não existe base pública que ligue placa → modelo, o app sempre
  pede para o usuário confirmar marca/modelo/ano manualmente depois da leitura da placa (igual ao
  comportamento do fluxo de câmera na landing page).
