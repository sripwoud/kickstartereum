import { Divider, Icon, Segment } from 'semantic-ui-react'

export const Footer = () => (
  <Divider horizontal>
    <Segment basic textAlign='center'>
      <p>
        Developed on
        <a href='https://www.ethereum.org' target='_blank' rel='noopener'>
          <Icon name='ethereum' />
        </a>
        with{'  '}<Icon name='like' color='red' padding='10px' />
        by{'  '}
        <a href='https://sripwoud.xyz' target='_blank' rel='noopener'>
          sripwoud
        </a>
      </p>
      <p>
        <a
          href='https://github.com/sripwoud/kickstartereum'
          target='_blank'
          rel='noopener'
        >
          <Icon name='github' size='large' color='black' />
        </a>
      </p>
    </Segment>
  </Divider>
)
