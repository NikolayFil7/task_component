import { Information, FieldContainer } from './components';
import { PLAYER, STATUS } from './constants';
import styles from './game.module.css';
import PropTypes from 'prop-types';

export const GameLayout = ({
	status,
	currentPlayer,
	field,
	handleCellClick,
	handleRestart,
}) => (
	<div className={styles.game}>
		<Information status={status} currentPlayer={currentPlayer} />
		<FieldContainer field={field} handleCellClick={handleCellClick} />
		<button className={styles.restatButton} onClick={handleRestart}>
			Начать заново
		</button>
	</div>
);

GameLayout.protoTypes = {
	status: PropTypes.oneOf([STATUS.DRAW, STATUS.TURN, STATUS.WIN]),
	currentPlayer: PropTypes.oneOf([PLAYER.CROSS, PLAYER.MOUGHT, PLAYER.NOBODY]),
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.MOUGHT, PLAYER.NOBODY]),
	),
	handleCellClick: PropTypes.func,
	handleRestart: PropTypes.func,
};
