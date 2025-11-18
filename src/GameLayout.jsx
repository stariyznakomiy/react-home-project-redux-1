import PropTypes from 'prop-types';
import { Field, Information } from './components';
import styles from './Game.module.css';

export const GameLayout = ({ onRestartClick }) => (
    <div className={styles.game}>
        <Information />
        <Field />
        <button className={styles.restartButton} onClick={onRestartClick}>
            Начать заново
        </button>
    </div>
);

GameLayout.propTypes = {
    onRestartClick: PropTypes.func,
};
