import styled from "styled-components";

export const CalculatorWrap = styled.div`
  position: relative;
  max-width: 320px;
  height: 520px;
  display: flex;
  flex-direction: column;
  background: #000;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
`;

export const CalculatorDisplay = styled.div`
  flex: 1;
  font-size: 5rem;
  line-height: 130px;
  color: #fff;
  background: #1c191c;
`;

export const CalculatorKeypad = styled.div`
  display: flex;
  height: 400px;

  button {
    width: 80px;
    height: 80px;
    font-size: 2rem;
    text-align: center;
    line-height: 80px;
    border-top: 1px solid #666;

    &.clear {
      width: 240px;
      border-right: 1px solid #666;
    }

    &.zero {
      width: 160px;
    }
  }
`;

export const Keys = styled.div`
  width: 240px;
  flex-shrink: 0;

  .function {
    display: flex;
    background: #fafafa;
  }

  .number {
    display: flex;
    flex-wrap: wrap;
    background: #fafafa;

    button {
      border-right: 1px solid #666;
    }
  }
`;

export const Operators = styled.div`
  background: #fa8f19;

  button {
    color: #fff;
  }
`;