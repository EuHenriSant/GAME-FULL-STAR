var SOM_EXPLOSAO = new Audio();
SOM_EXPLOSAO.src = 'snd/explosao.mp3';
SOM_EXPLOSAO.volume = 0.4;
SOM_EXPLOSAO.load();

function Explosao(context, imagem, x, y) {
   this.context = context;
   this.imagem = imagem;
   this.spritesheet = new Spritesheet(context, imagem, 1, 5);
   this.spritesheet.intervalo = 100;
   this.x = x;
   this.y = y;
   this.animando = false;
   
   var explosao = this;
   this.fimDaExplosao = null;
   this.spritesheet.fimDoCiclo = function() {
      explosao.animacao.excluirSprite(explosao);
      if (explosao.fimDaExplosao) explosao.fimDaExplosao();
   }
   
   SOM_EXPLOSAO.currentTime = 0.0;
   SOM_EXPLOSAO.play();
}
Explosao.prototype = {
   atualizar: function() {
      
   },
   desenhar: function() {

      var largura_quadro = this.imagem.width / 5;
      var altura_quadro = this.imagem.height;

      var x_desenho = this.x - largura_quadro / 2;
      var y_desenho = this.y - altura_quadro / 2;

      this.spritesheet.desenhar(x_desenho, y_desenho);
      this.spritesheet.proximoQuadro();
   }
}