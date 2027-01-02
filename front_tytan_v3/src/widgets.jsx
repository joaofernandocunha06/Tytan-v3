import {useState, useEffect} from 'react';

function RowHistory({children}) {
    return (
        <div className="row-history">
            {children}
        </div>
    )
}

function RowButtons(){
    return (
        <div className="row-buttons">
            <div>
                <button>LISTAR</button>
                <button>VOLTAR</button>
                <button>RECARREGAR</button>
            </div>
            <div>
                <input type="file"/>
                <button>ENVIAR</button>
                <input type="text" placeholder="Digite o nome da pasta"/>
                <button>CRIAR</button>
            </div>
        </div>
    )
}

function ApplicationBody({current_folder}) {
    return (
        <div className="application-body">
            <Sidebar>
               <button>1</button>
               <button>2</button>
               <button>3</button>
               <button>4</button>
               <button>5</button>
               <Card/>
            </Sidebar>
            <BodyViewer current_folder={current_folder}/>
        </div>
        )
}

function BodyViewer({current_folder}){
    const [childrenVar, setChildrenVar] = useState([])

    /*const fetchData = async () => {
        setChildrenVar(prev => [...prev, <Card data={childrenVar.length}/>])
    }*/

    const fetchData = async () => {
        const response = await fetch(
            `/api/trigger-content-request?q=${current_folder}`, 
            {
                method: 'POST'
            }
        );
        const json_response = await response.json();
        console.log(json_response);
    }

    return(
        <div className='body-viewer'>
            {childrenVar}
            <Card data="imagem"/>
            <Card data="pasta"/>
            <Card data="arquivo"/>
            <Card data="imagem"/>
            <Card data="pasta"/>
            <Card data="arquivo"/>
            <Card data="imagem"/>
            <Card data="pasta"/>
            <Card data="arquivo"/>
        </div> 
    )
}

function Sidebar({children}) {
    return(
        <div className='sidebar'>
            {children}
        </div>
    )
}

function Metadata({ refSetState }) {
  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    // 1. Tenta pela API moderna (propriedade direta, sem precisar de await)
    // 2. Se não existir (Firefox/Safari), usa Regex no userAgent como fallback
    const ehMobile = navigator.userAgentData
      ? navigator.userAgentData.mobile
      : /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    console.log('Dispositivo Mobile:', ehMobile);
    // Salva o booleano (true ou false) no estado
    setIsMobile(ehMobile);

    // Executa a função recebida como parâmetro, passando o resultado
    if (typeof refSetState === 'function') {
      refSetState(ehMobile);
    }
  }, [refSetState]);

  if (isMobile === null) return null;

  return (
    <div>
      Dispositivo Mobile: <strong>{isMobile ? 'Sim' : 'Não'}</strong>
    </div>
  );
}


function Card({data}) {
    const[dataVar, setDataVar] = useState(data);

    if (dataVar === "img"){
        return (
            <div className="card">
                imagem
            </div>
        )
    }
    else if (dataVar === "folder"){
        return (
            <div className="card">
                pasta
            </div>
        )
    }
    else if (dataVar === "file"){
        return (
            <div className="card">
                arquivo
            </div>
        )
    }
    else {
        return (
            <div className="card">
                {dataVar}
            </div>
        )
    }
}

export {RowHistory, RowButtons, ApplicationBody, Metadata, Card};