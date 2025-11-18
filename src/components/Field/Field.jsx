import { useDispatch, useSelector } from 'react-redux';
import { selectField } from '../../selectors';
import { handleCellClick } from '../../handlers';
import { FieldLayout } from './FieldLayout';

export const Field = () => {
    const field = useSelector(selectField);
    const dispatch = useDispatch();

    const onCellClick = (index) => {
        handleCellClick(index, dispatch);
    };

    return <FieldLayout field={field} onCellClick={onCellClick} />;
};
