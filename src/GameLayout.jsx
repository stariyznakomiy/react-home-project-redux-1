import { Field, Information } from './components';
import { handleRestart } from './handlers';
import styles from './Game.module.css';

export const GameLayout = () => (
    <div className={styles.game}>
        <Information />
        <Field />
        <button className={styles.restartButton} onClick={handleRestart}>
            Начать заново
        </button>
    </div>
);
