import { useState, useEffect } from "react";

function Tarefa() {

    const [completed, setCompleted] = useState(false);
    const [tarefa, setTarefa] = useState('');

    useEffect(() => {
        if (completed) {
            setTarefa('Parabéns! Você concluiu a tarefa!');
        } else {
            setTarefa('Tarefa Pendente');
        }
    }, [completed]);

    return (
        <div>
            <h2>Componente Tarefa</h2>
            <h5>{tarefa}</h5>
            <p>Conclua a tarefa</p>
            <button onClick={() =>  setCompleted(!completed)}>
                {completed ? "Marcar como pendente" : "Concluir Tarefa"}
            </button>
        </div>
    );
}

export default Tarefa