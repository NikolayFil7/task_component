import PropTypes from 'prop-types';
import { FieldLayout } from './field-layout';
import { PLAYER } from '../../constants';

export const FieldContainer = ({ field, handleCellClick }) => {
	return <FieldLayout field={field} handleCellClick={handleCellClick} />;
};

FieldContainer.propTypes = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.MOUGHT, PLAYER.NOBODY]),
	),
	handleCellClick: PropTypes.func,
};
