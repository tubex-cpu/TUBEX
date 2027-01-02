import React from 'react';
import {views as core} from './views/Core';
import {views as planets} from './views/Planets';
import {views as maps} from './views/Maps';
import {views as field} from './views/Field';
import {views as micro} from './views/Micro';

export const views: Record<string, React.FC> = {...core, ...planets, ...maps, ...field, ...micro};
