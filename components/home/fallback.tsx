import React from 'react'
import DataTable from '../DataTable'

interface SkeletonRow {
  id: number;
}

export const CoinOverviewFallback = () => {
  return (
    <div id="coin-overview-fallback">
      <div className="header">
        <div className="header-image skeleton rounded-full"></div>
        <div className="info">
          <div className="header-line-sm skeleton"></div>
          <div className="header-line-lg skeleton"></div>
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        <div className="period-button-skeleton skeleton"></div>
        <div className="period-button-skeleton skeleton"></div>
        <div className="period-button-skeleton skeleton"></div>
        <div className="period-button-skeleton skeleton"></div>
      </div>
      <div className="chart">
        <div className="chart-skeleton skeleton"></div>
      </div>
    </div>
  )
}

export const TrendingCoinsFallback = () => {
  const skeletonColumns: DataTableColumn<SkeletonRow>[] = [
    {
      header: "Name",
      cellClassName: "name-cell",
      cell: () => (
        <div className="name-link">
          <div className="name-image skeleton"></div>
          <div className="name-line skeleton"></div>
        </div>
      ),
    },
    {
      header: "24h Change",
      cellClassName: "change-cell",
      cell: () => (
        <div className="price-change">
          <div className="change-icon skeleton"></div>
          <div className="change-line skeleton"></div>
        </div>
      ),
    },
    {
      header: "Price",
      cellClassName: "price-cell",
      cell: () => <div className="price-line skeleton"></div>,
    },
  ];

  const skeletonData: SkeletonRow[] = Array.from({ length: 3 }, (_, i) => ({ id: i }));

  return (
    <div id="trending-coins-fallback">
      <h4>Trending Coins</h4>
      <DataTable
        data={skeletonData}
        columns={skeletonColumns}
        rowKey={(row) => row.id}
        tableClassName="trending-coins-table"
      />
    </div>
  )
}