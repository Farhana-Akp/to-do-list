

let text=document.getElementById('textspace');
    let list=document.getElementById('todolist');
      let impolist=document.getElementById('importentlist');
      let completelist=document.getElementById('completelist');

function addlist()
{
    
    if (text.value!=="")
    {
        let div=document.createElement('div');
                div.className="taskbox";
            div.innerText=text.value;
    list.appendChild(div);

        let button=document.createElement('button');
        button.className="buttoninprogress";
        button.innerText='Inprogress';
        div.appendChild(button);

 text.value="";
                button.onclick=function()
                {
                    impolist.appendChild(div);
                    button.remove();
                    let button2=document.createElement('button2');
        button2.className="buttoninprogress";
        button2.innerText='complete';
        div.appendChild(button2);

        button2.onclick=function()
        {

               button2.remove();
            completelist.appendChild(div);

        }
        
               
       
     
        
    }
}
}
    

   