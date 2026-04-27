import { useState, useEffect } from 'react';
import styles from './Exercicio3.module.css';

export function Exercicio3() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    if (segundos === 10) {
      alert('Tempo limite atingido!');

    }
  }, [segundos] )

  return (
    <div className={styles.container}>
      <h2>Cronômetro</h2>
      <div className={styles.display}>
        <span>{segundos}s</span>
      </div>
      <button 
        className={styles.btnAvançar}
        onClick={() =>
          setSegundos((prev) => {
            const next = prev + 1;
            if (next === 10) {
              alert('Tempo limite atingido!');
              return 0;
            }
            return next;
          })
        }
      > Avançar 1 segundo
      </button>
    </div>
  );
}