import gql from "graphql-tag";

export const xcalPriceQuery = gql`
  query {
    swapPair(id: "0x2cc6ac1454490afa83333fabc84345fad751285b") {
      token1Price
    }
  }
`;

export const volumeChange24h = gql`
  query MyQuery {
    currentDayData: token(id: "0xd2568accd10a4c98e87c44e9920360031ad89fcb") {
      tokenDayData(orderBy: date, orderDirection: desc, first: 2) {
        priceUSD
        dailyVolumeUSD
      }
    }
  }
`;
