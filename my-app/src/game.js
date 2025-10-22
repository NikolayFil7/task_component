import { useState } from 'react';
import { GameLayout } from './game-layout.js';
import { STATUS, PLAYER } from './constants';
import { handleCellClick, handleRestart } from './handlers';
import { createEmpthyField } from './utils';
import { FieldLayout } from './components/field/field-layout.js';

export const Game = () => {
	const [status, setStatus] = useState(STATUS.TURN);
	const [currentPlayer, setCurrentPlayer] = useState(PLAYER.CROSS);
	const [field, setField] = useState(createEmpthyField());

	const state = { status, setStatus, currentPlayer, setCurrentPlayer, field, setField };

	return (
		<GameLayout
			status={status}
			currentPlayer={currentPlayer}
			field={field}
			handleCellClick={(cellIndex) => handleCellClick(state, cellIndex)}
			handleRestart={() => handleRestart(state)}
		/>
	);
};
