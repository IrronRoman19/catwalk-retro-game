/**
* This is a Checkly CLI Dashboard construct. To learn more, visit:
* - https://www.checklyhq.com/docs/cli/
* - https://www.checklyhq.com/docs/cli/constructs-reference/#dashboard
*/

import { Dashboard } from 'checkly/constructs'

new Dashboard('catwalk-retro-game-movement-check-FwSwglWw', {
  tags: [],
  customUrl: 't7hjbvk7',
  logo: '',
  favicon: '',
  link: '',
  header: 'catwalk-retro-game-movement-check',
  description: '',
  width: 'FULL',
  refreshRate: 60,
  paginate: true,
  paginationRate: 60,
  sortByStatus: false,
  checksPerPage: 15,
  useTagsAndOperator: false,
  hideTags: false,
  enableIncidents: false,
  expandChecks: false,
  isPrivate: false,
  showP95: true,
  showP99: true,
  showHeader: true,
})
