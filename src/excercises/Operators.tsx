import { useState } from "react";
import "../index.css";

type Operation = {
  id: number;
  valueOne: number;
  valueTwo: number;
  suma: number;
  resta: number;
  mult: number;
  div: number;
};

export const Operators = () => {
  const [firstValue, setFirstValue] = useState("");
  const [secondValue, setSecondValue] = useState("");
  const [elements, setElements] = useState<Operation[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const firstValueToNumber = Number(firstValue);
    const secondValueToNumber = Number(secondValue);
    if (
      !formValidations(
        firstValue,
        secondValue,
        firstValueToNumber,
        secondValueToNumber,
      )
    ) {
      return;
    }

    if (editMode) {
      updateOperation(firstValueToNumber, secondValueToNumber);
    } else {
      addOperation(firstValueToNumber, secondValueToNumber);
    }
  };

  const formValidations = (
    firstValue: string,
    secondValue: string,
    firstValueToNumber: number,
    secondValueToNumber: number,
  ): boolean => {
    if (firstValue.trim() === "" || secondValue.trim() === "") {
      showError("El formulario no puede estar vacio");
      return false;
    }

    if (isNaN(firstValueToNumber) || isNaN(secondValueToNumber)) {
      showError("Los valores deben de ser numericos");
      return false;
    }

    if (secondValueToNumber === 0) {
      showError("El divisor no puede ser 0");
      return false;
    }

    return true;
  };

  const showError = (message: string) => {
    setError(message);
    setTimeout(() => setError(null), 2000);
  };

  const addOperation = (valueOne: number, valueTwo: number) => {
    const suma = valueOne + valueTwo;
    const resta = valueOne - valueTwo;
    const mult = valueOne * valueTwo;
    const div = Number((valueOne / valueTwo).toFixed(2));

    const element = {
      id: Date.now(),
      valueOne,
      valueTwo,
      suma,
      resta,
      mult,
      div,
    };

    const elementCopy = elements.slice();
    elementCopy.push(element);
    setElements(elementCopy);

    setFirstValue("");
    setSecondValue("");
  };

  const deleteOperation = (id: number) => {
    const filtered = elements.filter((el) => el.id !== id);
    setElements(filtered);
  };

  const editOperation = (id: number) => {
    const element = elements.find((el) => el.id === id);
    if (!element) return;

    setFirstValue(element.valueOne.toString());
    setSecondValue(element.valueTwo.toString());

    setEditMode(true);
    setEditId(id);
  };

  const updateOperation = (valueOne: number, valueTwo: number) => {
    if (editId === null) return;

    const idx = elements.findIndex((el) => el.id === editId);
    if (idx === -1) return;

    const suma = valueOne + valueTwo;
    const resta = valueOne - valueTwo;
    const mult = valueOne * valueTwo;
    const div = Number((valueOne / valueTwo).toFixed(2));

    const elementCopy = elements.slice();
    elementCopy[idx] = {
      id: editId,
      valueOne,
      valueTwo,
      suma,
      resta,
      mult,
      div,
    };

    setElements(elementCopy);
    setEditMode(false);
    setEditId(null);
    setFirstValue("");
    setSecondValue("");
  };

  return (
    <>
      <div className="container">
        <h1 className="mt-2">Ejercicio 1</h1>
        <p>
          {" "}
          Lee dos números y muestra su suma, resta, multiplicación y división.
        </p>

        <form onSubmit={handleSubmit} className="form-action">
          <label htmlFor="" className="form-label fw-bold">
            Primer Valor:{" "}
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="primer valor"
            value={firstValue}
            onChange={(e) => setFirstValue(e.target.value)}
          />

          <label htmlFor="" className="form-label fw-bold mt-2">
            Segundo Valor:{" "}
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="segundo valor"
            value={secondValue}
            onChange={(e) => setSecondValue(e.target.value)}
          />

          <button className="btn btn-primary d-block mx-auto mt-3">
            {editMode ? "Editar" : "Calcular"}
          </button>
        </form>

        {error && (
          <p className="bg-danger text-white text-center p-1 mt-2 rounded-3">
            {error}
          </p>
        )}

        <div className="result">
          <div className="p-2 mt-2">
            {elements.map((el) => (
              <div
                key={el.id}
                className="border border-primary mt-2 p-2 bg-light rounded"
              >
                <h5>
                  <strong>Valores:</strong> <strong>a:</strong> {el.valueOne}{" "}
                  <strong>b:</strong> {el.valueTwo}
                </h5>
                <br></br>
                <p>
                  <strong>Suma: </strong>
                  {el.suma}
                </p>
                <p>
                  <strong>Resta: </strong>
                  {el.resta}
                </p>
                <p>
                  <strong>Multiplicacion: </strong>
                  {el.mult}
                </p>
                <p>
                  <strong>Division: </strong>
                  {el.div}
                </p>
                <div className="buttons">
                  <button
                    className="btn btn-success me-2"
                    onClick={() => editOperation(el.id)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteOperation(el.id)}
                  >
                    Borrar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
