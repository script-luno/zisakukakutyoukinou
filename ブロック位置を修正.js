(function (Scratch) {
  "use strict";
  class js {
  getInfo() {
    return {
      id: 'jswougokasu',
      name: 'JSを動かす',
      blocks: [
        {
          opcode: 'jsblock',
          blockType: Scratch.BlockType.REPORTER,
          text: 'jsblock [code] を動かす',
          arguments: {
            code: {
              type: Scratch.ArgumentType.STRING,
            }
          }
        }
      ]
    };
  }

  jsblock(args) {
    try{
      const a = new Function(args.code);
      return a();
    }catch (error) {
      return "Error: " + error.message;
    };
  }
}
Scratch.extensions.register(new js());
})(Scratch);
