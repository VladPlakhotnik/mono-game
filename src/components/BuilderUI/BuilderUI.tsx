import React, { useState } from 'react'
import { Asset, Box, Container, Content, Tab, Tabs } from './BuilderUI.styles'
import { useAssetsManager } from '../../atom/assetsState'
import { assetsData, TabType } from './assets'

const tabs: TabType[] = ['Head', 'Hair', 'Eyes', 'Top', 'Bottom']

export const BuilderUI: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('Head')
  const { handleChangeAsset } = useAssetsManager()

  const handleTabClick = (tab: TabType) => setActiveTab(tab)

  return (
    <Container>
      <Content>
        <Box>
          {assetsData[activeTab].map(asset => (
            <Asset
              key={asset.name}
              onClick={() => handleChangeAsset(activeTab, asset.glb)}
            >
              {asset.name}
            </Asset>
          ))}
        </Box>
      </Content>
      <Tabs>
        {tabs.map(tab => (
          <Tab
            key={tab}
            onClick={() => handleTabClick(tab)}
            active={activeTab === tab}
          >
            {tab}
          </Tab>
        ))}
      </Tabs>
    </Container>
  )
}
