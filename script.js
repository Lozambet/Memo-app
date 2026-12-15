const container = document.getElementById('container')
const action_bar = document.getElementById('action-bar')

class memo{
    static count = 0
    constructor(color, title){
        memo.count++
        this.color=color
        this.title=title
        this.id=`memo #${memo.count}`
    }
    html(){
        const div = document.createElement('div')
        div.classList.add('memo')
        div.style.backgroundColor=this.color
        const tit = document.createElement('h4')
        div.setAttribute('id', this.id)
        tit.textContent=this.title
        div.append(tit)
        return div
    }
}

el=new memo('#fababa','hdgdggvvgfdgeh')
ol=new memo('#bafaf5','hrr ewgrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr')
al=new memo('#170744','wgwrwrwwww ewg')
container.append(el.html())
container.append(ol.html())
container.append(al.html())