import { FieldLayout } from './FieldLayout';
import { store } from '../../store';

export const Field = () => {
    const { field } = store.getState();

    return <FieldLayout field={field} />;
};
