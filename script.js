function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    
    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12){
        //BOM DIA
        img.src = './img/manha.webp'
        document.body.style.background = '#dfc29a'
    } else if (hora >= 12 && hora <= 18){
        //boa tarde
        img.src = './img/tarde.webp'
        document.body.style.background = '#fd8044'
    }else {
        //boa noite
        img.src = './img/noite.webp'
        document.body.style.background = '#506a71'
    }
}


