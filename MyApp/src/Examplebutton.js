import './Examplebutton.css';

class Examplebutton {
    render() {
        const button = document.createElement("button");
        button.innerHTML = 'Click me';
        button.classList.add('green-button');

        const body = document.querySelector("body");
        body.append(button);
    }
}
let store=new Examplebutton;

export default store;
