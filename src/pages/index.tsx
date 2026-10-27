import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import {translate} from '@docusaurus/Translate';
import Hero from '@site/src/components/HomepageSections/Hero';
import StatBar from '@site/src/components/HomepageSections/StatBar';
import QuickstartSteps from '@site/src/components/HomepageSections/QuickstartSteps';
import FeatureGrid from '@site/src/components/HomepageSections/FeatureGrid';
import ServerAdapters from '@site/src/components/HomepageSections/ServerAdapters';
import ExploreCards from '@site/src/components/HomepageSections/ExploreCards';
import CreatedBy from '@site/src/components/HomepageSections/CreatedBy';
import FinalCta from '@site/src/components/HomepageSections/FinalCta';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Vali-Valid"
      description={translate({
        id: 'homepage.meta.description',
        message: 'Schema validation for TypeScript — React, Vue, Svelte, Angular & 6 server frameworks',
        description: 'Homepage <head> meta description',
      })}
    >
      <Hero />
      <main>
        <StatBar />
        <QuickstartSteps />
        <FeatureGrid />
        <ServerAdapters />
        <ExploreCards />
        <CreatedBy />
        <FinalCta />
      </main>
    </Layout>
  );
}
