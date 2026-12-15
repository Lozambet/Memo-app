const container = document.getElementById('container')
const action_bar = document.getElementById('action-bar')
const plus = document.getElementById('plus')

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

function create_edit_menu(){
    const edit_menu = document.createElement('div');
    edit_menu.id = 'edit_menu';

    const scheletro = document.createElement('div');
    scheletro.id = 'scheletro';

    const title_inp = document.createElement('input');
    title_inp.type = 'text';
    title_inp.id = 'title_inp';
    title_inp.placeholder = 'Title...';
    title_inp.spellcheck = false;

    const textarea = document.createElement('textarea');
    textarea.className = 'card';
    textarea.placeholder = 'Your text here...';
    textarea.spellcheck = false;

    const buttons = document.createElement('div');
    buttons.id = 'buttons';

    const undo_btn = document.createElement('button');
    undo_btn.type = 'button';
    undo_btn.id = 'undo_btn';
    undo_btn.textContent = 'Undo';
    undo_btn.addEventListener('click', () => {
        edit_menu.classList.remove('visible');
    });

    const save_btn = document.createElement('button');
    save_btn.type = 'button';
    save_btn.id = 'save_btn';
    save_btn.textContent = 'Save';

    buttons.append(undo_btn, save_btn);
    scheletro.append(title_inp, textarea, buttons);
    edit_menu.append(scheletro);
    edit_menu.classList.add('visible')

    return edit_menu
}

el=new memo('#fababa','hdgdggvvgfdgeh')
ol=new memo('#bafaf5','hrr ewgrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr')
al=new memo('#170744','wgwrwrwwww ewg')
container.append(el.html())
container.append(ol.html())
container.append(al.html())

plus.addEventListener('click', ()=>{
    
    const menu = create_edit_menu()
    document.body.append(menu)
})