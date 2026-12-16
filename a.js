(function (Scratch) {
  "use strict";
  class scenario {
  getInfo() {
    return {
      id: 'strings1example',
      name: 'Encoding',
      blocks: [
        {
          opcode: 'voice',
          blockType: Scratch.BlockType.REPORTER,
          text: '声 [kyara] で [mozi] を喋らせる',
          arguments: {
            kyara: {
              type: Scratch.ArgumentType.STRING,
              menu: 'name'
            },
            mozi: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: 'scratchボールだにゃ！'
            }
          }
        }
      ],
      menus: {
        name: {
          acceptReporters: true,
          items: ['scratchボール','TurboWarpボール','<規制されました。>ボール','HTMLボール','JSボール','CSSボール']
        }
      }
    };
  }

  voice (args) {
    switch (args.kyara) {
        case "scratchボール":
            return `ずんだもん（ノーマル）,${args.mozi}`;
        case "TurboWarpボール":
            return `玄野武宏（ノーマル）,${args.mozi}`;
        case "<規制されました。>ボール":
            return `雀松朱司（ノーマル）,${args.mozi}`;
        case "HTMLボール":
            return `青山龍星（ノーマル）,${args.mozi}`;
        case "JSボール":
            return `春日部つむぎ（ノーマル）,${args.mozi}`;
        case "CSSボール":
            return `四国めたん（ノーマル）,${args.mozi}`;
        default:
            return `不明なキャラ${args.kyara}`;
    };
  }
}
Scratch.extensions.register(new scenario());
})(Scratch);
