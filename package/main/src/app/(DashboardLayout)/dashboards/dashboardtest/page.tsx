"use client";
import React from "react";
import { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import { Grid } from "@mui/material";
import PageContainer from "@/app/components/container/PageContainer";


import CongratulationsCard from "@/app/components/dashboards/dashboard1/CongratulationsCard";
import ProfielExpanceCard from "@/app/components/dashboards/dashboard2/ProfileExpanceCard";
import ProductSales from "@/app/components/dashboards/dashboard2/ProductSales";
import TrafficDistribution from "@/app/components/dashboards/dashboard2/TrafficDistribution";
import TopEmployees from "@/app/components/dashboards/dashboard2/TopEmployees";

export default function Dashboardtest() {
  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    (<PageContainer
      title="Prototype Dashboard"
      description="this is eCommerce Dashboard"
    >
      <Box>
        <Grid container spacing={3}>
          
          {/* column */}
          <Grid
            size={{
              xs: 12,
              lg: 8
            }}>
            <ProfielExpanceCard />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4
            }}>
            <ProductSales />
          </Grid>
          
          <Grid
            size={{
              xs: 12,
              lg: 6
            }}>
            <TrafficDistribution />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 8
            }}>
            <TopEmployees />
          </Grid>
        
          <Grid
            size={{
              xs: 12,
              lg: 6
            }}>
            <CongratulationsCard isLoading={isLoading} />
          </Grid>

        </Grid>
      </Box>
    </PageContainer>)
  );
}
