import { IPosRaw, IPosUnit, IPosValue } from './IPosValue';

export interface ISpacingModel {
  padding: IPosValue;
  margin: IPosValue;
}

export type SpacingBox = keyof ISpacingModel;

export interface ISpacingUnits {
  padding: IPosUnit;
  margin: IPosUnit;
}

export interface ISpacingRaw {
  padding: IPosRaw;
  margin: IPosRaw;
}
