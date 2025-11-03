// Conteúdo para o arquivo ObjetoVidaExtra.js
function ObjetoVidaExtra(context, imagem) {
   this.context = context;
   this.imagem = imagem;
   this.x = 0;
   this.y = 0;
   this.velocidade = 200; // Velocidade de queda lenta
}

ObjetoVidaExtra.prototype = {
   atualizar: function() {
      // Movimento para baixo usando o tempo decorrido
      this.y += 
         this.velocidade * this.animacao.decorrido / 1000;
      
      // Se saiu da tela, remover
      if (this.y > this.context.canvas.height) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   },
   
   desenhar: function() {
      var ctx = this.context;
      var img = this.imagem;
      ctx.drawImage(img, this.x, this.y, img.width, img.height);
   },
   
   retangulosColisao: function() {
      // Retângulo de colisão simples (pode ajustar)
      return [ 
         {x: this.x, y: this.y, largura: this.imagem.width, altura: this.imagem.height},
      ];
   },
   
   colidiuCom: function(outro) {
      // Se colidiu com a nave, a nave ganha vida
      if (outro instanceof Nave) {
         outro.vidasExtras++; // Adiciona uma vida extra!
         
         // Remove o power-up do jogo
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
      // O power-up não colide com tiros ou inimigos (não precisa de 'else if')
   }
};